const express = require("express");
const app = express();
const port = 8080;
const Path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");


app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", Path.join(__dirname, "views"));

app.use(express.static(Path.join(__dirname, 'public')));

let posts = [
    {
        id: uuidv4(),
        username: "g@urish@rm@__2256",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNatPJ6cB-XkyGkyVj6QiL3WmSYZv4gUvzUw&s",
        caption: "My new post",
        likes: 4,

    },
    {
        id: uuidv4(),
        username: "__An@ndsh@rm@__2205",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEPk6TIZMf1jh6E6T679sJNksUIUOEXnC-Dg&s",
        caption: "Aesthetic post",
        likes: 7,

    }
    , {
        id: uuidv4(),
        username: "KumarRahaul__1222",
        image: "https://www.shutterstock.com/image-photo/attractive-caucasian-girl-taking-selfie-260nw-420676354.jpg ",
        caption: "loving nature is a blessing   ",
        likes: 3,

    },
    {
        id: uuidv4(),
        username: "piy@nshuj@in_7845",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEPk6TIZMf1jh6E6T679sJNksUIUOEXnC-Dg&shttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvyF4yAs-enz2Yn31lNY5WnVbAuk03bRIPA&s",
        caption: "loving nature is a blessing",
        likes: 9,

    },
];
app.get("/posts", (req, res) => {
    res.render("app.ejs", { posts });
});



app.get("/newpost", (req, res) => {
    res.render("newpost.ejs");
});
app.post("/newpost", (req, res) => {
    const { username, image, caption } = req.body;
    posts.push({ username, image, caption, id: uuidv4(), likes: 0 });
    res.redirect("/posts");
});



app.get("/like/:id", (req, res) => {
    const post = posts.find((p) => p.id == req.params.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    post.likes += 1;
    res.redirect("/posts");
});



app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id == p.id);
    res.render("detailPost.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
const{username,image,caption}=req.body;
    let post = posts.find((p) => id == p.id);
    post.username=username;
    post.image=image;
    post.caption=caption;
    console.log(post);
    res.redirect("/posts");

});
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id == p.id);
    res.render("edit.ejs", { post });
});
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});