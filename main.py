from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Company
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def home():
    return FileResponse("templates/index.html")

@app.get("/companies")
def list_companies(search: str = None, db: Session = Depends(get_db)):
    query = db.query(Company)
    if search:
        query = query.filter(Company.name.contains(search))
    return query.all()

@app.post("/companies")
def add_company(name: str, db: Session = Depends(get_db)):
    company = Company(name=name)  # create a new Company instance with the provided name, create a new Python object company using your model class Company
    db.add(company)
    db.commit() # to save the new company permanently
    db.refresh(company) # to get the generated ID
    return company

@app.put("/companies/{company_id}")
def update_company(company_id: int, name: str, db: Session = Depends(get_db)):
    company = db.get(Company, company_id)
    company.name = name
    db.commit()
    return company
