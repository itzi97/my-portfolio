---
title: "Building a Lightweight ODM in Python"
description: "How a classmate and I built a custom Object-Document Mapper for MongoDB, with a Redis cache, in Python — the design decisions, the tradeoffs, and what I'd do differently."
pubDate: 2026-06-02
updatedDate: 2026-12-20
tags: ["Python", "MongoDB", "Redis", "Backend"]
---

Most tutorials reach for [Mongoengine](https://mongoengine.org/) or [Beanie](https://beanie-odm.dev/) the moment MongoDB enters the picture. For a university project simulating a social network backend, a classmate and I built a small ODM from scratch instead. This is what I learned.

## The problem

The project required storing users, companies and educational centres in MongoDB (documents) and using Redis for caching, sessions and a help-desk queue. The obvious move was to grab an existing ODM and a Redis client and wire them together. But we wanted to understand what an ODM actually *does* under the hood — and a university project is exactly the right place to make that trade.

The core job of an ODM is simple: map between Python objects and the raw dictionaries a database driver gives you. The interesting part is everything that surrounds that mapping — validation, indexes, and knowing when *not* to hit the database.

## The design

We settled on three layers:

**1. A base `Model` class** that every model inherits from. It keeps the document in an internal dictionary, tracks which fields changed, and exposes `save()`, `delete()`, `find()`, `aggregate()` and `find_by_id()`, which delegate to `pymongo`. `save()` only sends the fields that changed.

```python
# abridged from ODM/model.py
class Model:
    def save(self) -> None:
        filter_key = "_id" if "_id" in self._data else "name" if "name" in self._data else None
        existing_doc = self._db.find_one({filter_key: self._data.get(filter_key)}) if filter_key else None

        if existing_doc:
            data_to_update = {k: self._data[k] for k in self._modified_vars}
            if data_to_update:
                self._db.update_one({filter_key: self._data[filter_key]}, {"$set": data_to_update})
            self._data["_id"] = existing_doc["_id"]
        else:
            res = self._db.insert_one(self._data)
            self._data["_id"] = res.inserted_id

        self._modified_vars.clear()
```

**2. Models generated from a YAML schema.** There is no hand-written class per collection. `initApp()` reads `models.yml` and creates one `Model` subclass per entry, with its required fields, its allowed fields and its indexes (unique, regular and geospatial). Validation is by field name: a missing required field or an unknown field raises an error. Types are not checked.

**3. A Redis cache inside the read methods.** `find_by_id()`, `find()` and `aggregate()` look in Redis first and fall back to MongoDB, storing the result for 24 hours. Writes refresh the document's own entry and clear the cached query results.

```python
# abridged from ODM/model.py
@classmethod
def find_by_id(cls, id: str):
    cache_key = f"{cls.__name__}:byid:{id}"
    cached = cls._redis_client.get(cache_key)
    if cached:
        return cls(**json.loads(cached))

    doc = cls._db.find_one({"_id": ObjectId(id)})
    if doc:
        cls._redis_client.set(cache_key, json.dumps(doc, cls=MongoJSONEncoder), ex=86400)
        return cls(**doc)
    return None
```

## What worked

Putting the cache inside `Model` turned out cleaner than expected. Every generated model gets caching for free, with no changes to call sites.

Generating the classes from YAML was worth doing early. Adding a collection, a field or an index is an edit to one file, and the validation and index creation follow from it.

## What I'd change

Checking field names against two sets was fine for a handful of fields per model, but it says nothing about types. I'd use [Pydantic](https://docs.pydantic.dev/) models as the data layer and keep the ODM purely responsible for persistence.

The cache invalidation is blunt: any write clears the cached query results of every model, not only the one that changed. That is safe, but it throws away more than it needs to.

`pymongo`'s synchronous driver also blocks the thread on every database call. For a real API this matters — [Motor](https://motor.readthedocs.io/) and `redis.asyncio` would be the right swap, especially combined with FastAPI.

The one I didn't think about at the time was migrations. MongoDB's schemaless nature means you can ship a new field and old documents just won't have it. That's convenient until it isn't. A lightweight migration log, even just a versioned script collection, would have saved time when the schema evolved mid-project.

There are also no automated tests, only scripts we ran by hand.

Building your own ODM for production is almost never the right call — Beanie with Pydantic v2 is excellent and well-maintained. But building one once, at small scale, gives you a much clearer mental model of what any ODM is actually doing when you use it. The caching layer in particular is something I now think about explicitly every time I design a data access pattern.

Full source on [GitHub](https://github.com/itzi97/AD-ODM), where both authors are credited.
