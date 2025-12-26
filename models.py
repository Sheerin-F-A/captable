from sqlalchemy import Column, Integer, String, DateTime
from database import Base

class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    incorporation_date = Column(DateTime)
    state = Column(String)
