create database Course_Management;
use Course_Management;
create table users(
userId int primary key auto_increment,
name varchar(100) not null,
email varchar(100) unique not null,
password varchar(255) not null,
phone varchar(15),
designation varchar(15),
role varchar(30),
status varchar(20) default 'active'
);

create table courses (
    courseId int primary key auto_increment,
    courseName varchar(100) not null,
    description varchar(500),
    startDate date,
    endDate date,
    totalPlannedHours int,
    status varchar(20) default 'active'
);

create table modules (
    moduleId int primary key auto_increment,
    courseId int,
    moduleName varchar(100) not null,
    description varchar(500),
    plannedHours int,
    status varchar(20) default 'active',
    foreign key (courseId) references courses(courseId)
);
insert into users(name,email,password,phone,designation,role) values('Mrunal','mrunal@gmail.com',12345,1234567890,'Student','student');
insert into users(name,email,password,phone,designation,role) values('Prachi','prachi@gmail.com',12345,9876543210,'Trainer','trainer');
insert into users(name,email,password,phone,designation,role) values('Prajakta','prajakta@gmail.com',12345,1234509876,'Manager','manager');

insert into courses(courseName,description,startDate,endDate,totalPlannedHours)values('Java','Java Programming','2026-01-01','2026-03-01',100);
insert into courses(courseName,description,startDate,endDate,totalPlannedHours)values('Python','Python Programming','2026-02-01','2026-04-01',80);

insert into modules(courseId, moduleName, description, plannedHours)values(1, 'Java Basics', 'Introduction to Java', 20);
insert into modules(courseId, moduleName, description, plannedHours)values (1, 'OOP', 'Object Oriented Programming', 30);
insert into modules(courseId, moduleName, description, plannedHours)values(2, 'Python Basics', 'Introduction to Python', 20);

select * from users;
select * from courses;
select * from modules;
show tables;