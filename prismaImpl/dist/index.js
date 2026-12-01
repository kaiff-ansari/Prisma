import prisma from "./config/prisma.js";
import express from "express";
const app = express();
app.use(express.json());
app.get("/users", async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});
app.get("/todo/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
    }
    const user = await prisma.user.findUnique({
        where: {
            id: id
        },
        select: {
            todo: true
        }
    });
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
});
async function createUser() {
    const user = await prisma.user.create({
        data: {
            username: "Mohd Kaif",
            email: "kaif12@gmail.com",
            password: "kaif123"
        }
    });
    console.log("User Created Successfully", user);
}
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
//# sourceMappingURL=index.js.map