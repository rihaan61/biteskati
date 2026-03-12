from typing import Sequence, Any
from sqlalchemy.orm import Query

DEFAULT_PAGE_SIZE = 12

def paginate(query: Query, page: int = 1, page_size: int = DEFAULT_PAGE_SIZE):
    total = query.count()
    items = query.offset((page - 1) * page_size).limit(page_size).all()
    return {"total": total, "page": page, "page_size": page_size, "items": items}
