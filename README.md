# Practical-Exam
Question 8: Food Delivery API
Task:
Create Food Item Management APIs using:
● Express
● MongoDB
● Mongoose
Food Schema:
{
name: String,
category: String,
price: Number,
isAvailable: Boolean
}

APIs:
● POST /foods
● GET /foods
● GET /foods/:id

● PUT /foods/:id
● DELETE /foods/:id
Constraints:
● All fields required except isAvailable
● Default value of isAvailable should be true
● price must be greater than 0
Bonus:
Create API:
GET /foods/available

Return all available food items.