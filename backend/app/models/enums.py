from enum import Enum


class AccountType(str, Enum):
    INDIVIDUAL = "INDIVIDUAL"
    COMPANY = "COMPANY"
    TRUST = "TRUST"
    SMSF = "SMSF"


class UserRole(str, Enum):
    ADMINISTRATORS = "ADMINISTRATORS"
    MANAGERS = "MANAGERS"
    AGENTS = "AGENTS"
    CUSTOMERS = "CUSTOMERS"


class PropertyType(str, Enum):
    HOUSE = "HOUSE"
    APARTMENT = "APARTMENT"
    TOWNHOUSE = "TOWNHOUSE"
    LAND = "LAND"
    COMMERCIAL = "COMMERCIAL"
    INDUSTRIAL = "INDUSTRIAL"
    RETAIL = "RETAIL"
    OFFICE = "OFFICE"


class ProjectStatus(str, Enum):
    PLANNING = "PLANNING"
    UNDER_CONSTRUCTION = "UNDER_CONSTRUCTION"
    COMPLETED = "COMPLETED"


class MembershipType(str, Enum):
    INVESTOR = "INVESTOR"
    AGENCY = "AGENCY"
    BUSINESS = "BUSINESS"

