CREATE TABLE orders (
                        id BIGSERIAL PRIMARY KEY,
                        customer_name VARCHAR(255) NOT NULL,
                        customer_email VARCHAR(255) NOT NULL,
                        total_amount DECIMAL(10,2) NOT NULL,
                        status VARCHAR(20) NOT NULL,
                        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP
);

CREATE TABLE payment_schedules (
                                   id BIGSERIAL PRIMARY KEY,
                                   order_id BIGINT NOT NULL REFERENCES orders(id),
                                   installment_number INTEGER NOT NULL,
                                   due_date DATE NOT NULL,
                                   amount DECIMAL(10,2) NOT NULL,
                                   fee_amount DECIMAL(10,2) DEFAULT 0,
                                   status VARCHAR(20) NOT NULL,
                                   payment_option VARCHAR(20),
                                   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                                   paid_at TIMESTAMP
);

CREATE INDEX idx_payment_schedules_order_id ON payment_schedules(order_id);
CREATE INDEX idx_payment_schedules_status ON payment_schedules(status);