
# PHP Backend Learning Notes

## 1. Difference between Indexed and Associative Arrays in PHP

**Indexed Array:**
An indexed array stores values using numeric indexes starting from 0.

Example:
```php
$students = array("Rahul", "Priya", "Amit");

echo $students[0];
```

Output: Rahul

**Associative Array:**
An associative array stores values using named keys.

Example:
```php
$student = array(
    "name" => "Rahul",
    "marks" => 85
);

echo $student["name"];
```

Output: Rahul

## 2. What is the purpose of $_POST?

$_POST is a PHP superglobal variable used to collect form data submitted using the POST method.

Example:
```php
$name = $_POST["name"];
echo $name;
```

It is commonly used for registration and login forms.

## 3. What are CRUD Operations?

CRUD stands for:

- Create: Insert new data.
- Read: Display existing data.
- Update: Modify existing data.
- Delete: Remove existing data.

These operations are used to manage database records.

## 4. What is MySQL?

MySQL is a relational database management system (RDBMS).

It is used to store, organize and manage data in tables.

Example: Student records, product details and user information.

## 5. How does PHP communicate with MySQL?

PHP communicates with MySQL using database connection methods such as MySQLi or PDO.

Example:
```php
$conn = new mysqli("localhost", "root", "", "mydatabase");

if ($conn->connect_error) {
    die("Connection failed");
}

echo "Database Connected Successfully";
```

PHP sends SQL queries to MySQL to insert, read, update and delete data.
