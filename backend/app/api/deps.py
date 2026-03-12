from fastapi import Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.auth.jwt import get_current_user, require_role

get_db_dep = get_db
get_current_user_dep = get_current_user
require_role_dep = require_role
