CREATE TABLE users_mono (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users_partitioned (
    id INT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) PARTITION BY RANGE (id);

CREATE TABLE users_part_1 PARTITION OF users_partitioned 
    FOR VALUES FROM (0) TO (50000);

CREATE TABLE users_part_2 PARTITION OF users_partitioned 
    FOR VALUES FROM (50000) TO (100000);