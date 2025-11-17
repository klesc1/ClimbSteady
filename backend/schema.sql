/*
  Schema for CLIMBDB
  Run this in SQL Server after creating a database named CLIMBDB
*/

CREATE TABLE Users (
  id INT IDENTITY(1,1) PRIMARY KEY,
  username NVARCHAR(100) NOT NULL,
  email NVARCHAR(255) NOT NULL UNIQUE,
  password_hash NVARCHAR(255) NOT NULL
);

CREATE TABLE ClimbingSessions (
  id INT IDENTITY(1,1) PRIMARY KEY,
  user_id INT NOT NULL,
  session_date DATE NOT NULL,
  location NVARCHAR(255) NOT NULL,
  route_grade NVARCHAR(50) NOT NULL,
  duration_minutes INT NOT NULL,
  notes NVARCHAR(MAX) NULL,
  CONSTRAINT FK_User_Sessions FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);

--  Some optional sample data
INSERT INTO Users (username, email, password_hash)
VALUES ('sample', 'sample@example.com', 'SAMPLE_HASH');

INSERT INTO ClimbingSessions (user_id, session_date, location, route_grade, duration_minutes, notes)
VALUES (1, GETDATE(), 'Local Gym', '5.10a', 60, 'Sample session');
