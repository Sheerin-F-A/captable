from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey, Date
from database import Base

class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    incorporation_date = Column(DateTime)
    state = Column(String)

class Option(Base):
    __tablename__ = "options"

    id = Column(Integer, primary_key=True)
    company_id = Column(Integer, ForeignKey("companies.id"))
    grant_date = Column(Date)
    shares = Column(Integer)
    exercise_price = Column(Float)

class Stock(Base):
    __tablename__ = "stocks"

    id = Column(Integer, primary_key=True)
    company_id = Column(Integer, ForeignKey("companies.id"))
    issue_date = Column(Date)
    shares = Column(Integer)
    price_per_share = Column(Float)
