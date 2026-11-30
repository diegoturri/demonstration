# Demonstration

A hands-on backend engineering project designed to demonstrate practical software engineering skills through the incremental development of a distributed financial system.

## Purpose

This repository provides a transparent, inspectable representation of my current software engineering abilities.

Rather than focusing on a particular programming language or framework, the project focuses on the engineering principles behind building reliable, maintainable and scalable backend systems.

The implementation is intentionally developed from the ground up, allowing technical and architectural decisions to be evaluated directly through the source code.

## Engineering Focus

The project is designed to demonstrate competency across several areas of backend engineering:

- RESTful API design and CRUD operations
- Microservice architecture and service isolation
- Relational database design and management
- Input validation and error handling
- Secure database interaction
- Automated testing and integration testing
- Containerization and service orchestration
- Authentication and authorization
- Inter-service communication
- Data consistency and transaction management
- Continuous integration and delivery

These capabilities are introduced incrementally as the system evolves.

## Application Domain

The project uses a simplified banking system as its application domain.

Financial systems provide a meaningful environment for exploring engineering challenges such as identity management, authorization, transactional integrity, service boundaries and consistency across distributed components.

The objective is not to create a production-ready banking platform, but to demonstrate the engineering practices involved in building complex backend systems.

## Architecture

The system follows a microservice-oriented architecture, where each microservice is responsible for a well-defined business domain and maintains ownership of its own data.

Each microservice has an independent Docker Compose configuration defining the containers required to fulfill its responsibilities.

A higher-level Docker Compose configuration integrates the individual microservices, allowing the system to be operated as a whole while preserving service independence.

### Services

| Service      | Responsibility                                     | Status         |
| ------------ | -------------------------------------------------- | -------------- |
| Identity     | User management, identity and access control       | In development |
| Transactions | Financial transactions and transactional integrity | Planned        |
| Accounts     | Account management and balances                    | Planned        |
| API Gateway  | Unified entry point and request routing            | Planned        |

### Current implementation

The Identity microservice currently consists of two containerized components:

- **API:** Handles HTTP requests, business logic, input validation and database interaction.
- **Database:** Provides persistent storage through a dedicated PostgreSQL instance.

The components communicate over an internal Docker network.

## Technology Stack

| Area             | Technology          |
| ---------------- | ------------------- |
| Language         | JavaScript          |
| Runtime          | Node.js             |
| API framework    | Express             |
| Database         | PostgreSQL          |
| Containerization | Docker              |
| Orchestration    | Docker Compose      |
| Testing          | Node.js Test Runner |

The technology stack is a means of implementing and demonstrating engineering principles rather than the primary focus of the project.

## Development Approach

All application code and tests are manually written by me.

AI tools are used primarily for code review, bug identification, technical discussion and alignment with established industry practices, rather than for generating the implementation.

This approach ensures that the repository reflects my own technical understanding, problem-solving abilities and engineering decisions.

## Project Status

This is an actively evolving engineering portfolio project.

New capabilities are introduced incrementally, with an emphasis on understanding, implementation quality, maintainability and correctness rather than feature quantity.
