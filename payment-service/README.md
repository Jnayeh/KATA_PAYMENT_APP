# Payment Installments Handling Service

A reactive Spring Boot microservice for handling payment installments with R2DBC and PostgreSQL.

## Features
- Create and manage orders with installment plans
- Support for multiple installment options (3, 4 installments)
- Dynamic fee calculation
- Bank transfer fee handling
- Reactive programming with WebFlux and R2DBC
- Database migrations with Flyway
- API documentation with OpenAPI/Swagger
- Input validation and error handling

## Technology Stack
- Java 25
- Spring Boot 4.0.3
- Spring WebFlux
- Spring Data R2DBC
- PostgreSQL
- Flyway
- MapStruct
- Lombok
- OpenAPI 3
- Project Reactor

## Prerequisites
- Java 25
- PostgreSQL 14
- Maven 3.8+

## Configuration

### PostgreSQL Setup
1. Install docker

2. Create PostgreSQL container and database:
```
docker run --name postgres-db -e POSTGRES_USER=mourad -e POSTGRES_PASSWORD=mourad -e POSTGRES_DB=payment_db -p 5432:5432 -d postgres
```

3. Tables are automatically created by Flyway migrations on application startup.

## Installation
1. Clone the repository
```bash
git clone https://github.com/yourusername/payment-service.git
cd payment-service
```

2. Configure database credentials in `application.properties`

3. Build the project
```bash
mvn clean package
```

4. Run the application
```bash
mvn spring-boot:run
```

## API Documentation
After starting the application:
- Swagger UI: http://localhost:8080/swagger-ui.html
- OpenAPI JSON: http://localhost:8080/v3/api-docs

### Main Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders/orders | Create a new order |
| GET | /api/orders/orders | Get all orders |

### Request/Response Examples

**Create Order Request:**
```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "totalAmount": 1000.00,
  "paymentMethod": "FOUR_INSTALLMENTS"
}
```

**Create Order Response:**
```json
{
  "id": 1,
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "totalAmount": 1000.00,
  "status": "PENDING",
  "createdAt": "2024-01-15T10:30:00"
}
```

## Database Migrations

Migration files location:
```
src/main/resources/db/migration/
```

### Current Migrations
- **V1__init_database.sql** - Creates orders and payment_schedules tables
- **V2__add_bank_account_to_payment_schedules.sql** - Adds bank account column

### Creating New Migrations
**WARNING: There must be 2 '_' between the version and the migration name**
1. Create file: `V{version}__description.sql`
2. Place in `src/main/resources/db/migration/`
3. Add SQL statements
4. Restart application

Example:
```sql
ALTER TABLE orders ADD COLUMN payment_method VARCHAR(50);
```

## Testing
```bash
mvn test
```

## Project Structure
```
payment-service/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/keyrus/payment/
│   │   │       ├── features/       # Features logic
│   │   │       ├── config/         # Configuration classes
│   │   │       ├── controller/     # REST controllers
│   │   │       ├── dto/            # Data Transfer Objects
│   │   │       ├── entity/         # Database entities
│   │   │       ├── exception/      # Custom exceptions
│   │   │       ├── mapper/         # MapStruct mappers
│   │   │       ├── repository/     # R2DBC repositories
│   │   │       ├── service/        # Business logic
│   │   │       └── validator/      # Custom validators
│   │   └── resources/
│   │       ├── application.properties
│   │       └── db/migration/
│   │           ├── V1__init_database.sql
│   │           └── V2__*.sql
│   └── test/                        # Unit and integration tests
├── pom.xml
└── README.md
```

## Payment Calculation Logic

### Fee Structure
- 3 installments: 0% fee
- 4 installments: 5% fee
- Bank transfer: 1€ fee

### Installment Calculation
```
Total with fees = Total Amount + (Configured Installment Fees % / 100)
Installment Amount = Total with Fees / Number of Installments
```

