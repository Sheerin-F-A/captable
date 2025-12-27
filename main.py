from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Company, Option, Stock
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi import HTTPException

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

@app.get("/company.html")
def company_page():
    return FileResponse("templates/company.html")

@app.get("/companies")
def list_companies(search: str = None, db: Session = Depends(get_db)):
    query = db.query(Company)
    if search:
        query = query.filter(Company.name.contains(search))
    return query.all()

@app.post("/companies")
def add_company(name: str, db: Session = Depends(get_db)):
    if not name.strip():
        raise HTTPException(status_code=400, detail="Company name cannot be empty")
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

@app.post("/companies/{company_id}/options")
def add_option(company_id: int, shares: int, exercise_price: float, db: Session = Depends(get_db)):
    opt = Option(company_id=company_id, shares=shares, exercise_price=exercise_price)
    db.add(opt)
    db.commit()
    db.refresh(opt)
    return opt

@app.get("/companies/{company_id}/options")
def list_options(company_id: int, db: Session = Depends(get_db)):
    return db.query(Option).filter(Option.company_id == company_id).all()

@app.post("/companies/{company_id}/stocks")
def add_stock(company_id: int, shares: int, price_per_share: float, db: Session = Depends(get_db)):
    stock = Stock(company_id=company_id, shares=shares, price_per_share=price_per_share)
    db.add(stock)
    db.commit()
    db.refresh(stock)
    return stock

@app.get("/companies/{company_id}/stocks")
def list_stocks(company_id: int, db: Session = Depends(get_db)):
    return db.query(Stock).filter(Stock.company_id == company_id).all()

@app.put("/companies/{company_id}")
def update_company(company_id: int, name: str, db: Session = Depends(get_db)):
    company = db.query(Company).get(company_id)
    company.name = name
    db.commit()
    db.refresh(company)
    return company

@app.put("/options/{option_id}")
def update_option(option_id: int, shares: int, exercise_price: float, db: Session = Depends(get_db)):
    opt = db.query(Option).get(option_id)

    opt.shares = shares
    opt.exercise_price = exercise_price

    db.commit()
    db.refresh(opt)
    return opt

@app.put("/stocks/{stock_id}")
def update_stock(stock_id: int, shares: int, price_per_share: float, db: Session = Depends(get_db)):
    stk = db.query(Stock).get(stock_id)

    stk.shares = shares
    stk.price_per_share = price_per_share

    db.commit()
    db.refresh(stk)
    return stk

@app.delete("/options/{option_id}")
def delete_option(option_id: int, db: Session = Depends(get_db)):
    opt = db.query(Option).get(option_id)

    if not opt:
        return {"status": "not found"}

    db.delete(opt)
    db.commit()
    return {"status": "deleted"}

@app.delete("/stocks/{stock_id}")
def delete_stock(stock_id: int, db: Session = Depends(get_db)):
    stk = db.query(Stock).get(stock_id)

    if not stk:
        return {"status": "not found"}

    db.delete(stk)
    db.commit()
    return {"status": "deleted"}

@app.delete("/companies/{company_id}")
def delete_company(company_id: int, db: Session = Depends(get_db)):
    company = db.query(Company).get(company_id)

    if not company:
        return {"status": "not found"}

    db.delete(company)
    db.commit()
    return {"status": "deleted"}
