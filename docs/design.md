# Communities Module Design

## 1. User Stories

1. As a user, I want to view all communities so that I can discover available communities.

2. As a user, I want to search communities by name so that I can find a specific community.

3. As a user, I want to view a community's details so that I can learn more about it.

4. As a user, I want to create a community so that I can bring people together.

5. As a user, I want each community to have a unique ID so that it can be identified.

6. As a user, I want to see when a community was created so that I can know its age. 

## 2. Roles

### 1. Member
- Can view all communities.
- Can search communities by name.
- Can view individual community details.

### 2. Admin
- Can view all communities.
- Can search communities by name.
- Can view individual community details.
- Can create new communities.
## 3. Entities

### 1. User
- id: Unique identifier.
- name: User's full name.
- email: User's email address.
- password: User's password.
- role: User's role (Member or Admin).
- createdAt: Date the user was created.

### 2. Community
- id: Unique identifier.
- name: Name of the community.
- description: Description of the community.
- type: Type of community.
- createdAt: Date the community was created.

### 3. Membership
- id: Unique identifier.
- userId: ID of the user.
- communityId: ID of the community.
- joinedAt: Date the user joined.

### 4. Post
- id: Unique identifier.
- communityId: ID of the community.
- userId: ID of the author.
- content: Text shared in the post.
- createdAt: Date the post was created.

### 5. Comment
- id: Unique identifier.
- postId: ID of the post.
- userId: ID of the author.
- content: Comment text.
- createdAt: Date the comment was created.
## 4. API

| Method | Endpoint | Description | Response |
|---|---|---|---|
| GET | /api/communities | Retrieve all communities. Supports optional name search using ?search= | 200 OK |
| GET | /api/communities/:id | Retrieve a community by ID. | 200 OK or 404 Not Found |
| POST | /api/communities | Create a new community. | 201 Created |