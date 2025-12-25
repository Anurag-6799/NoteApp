const config = require("./config/db.config");
const mongoose = require("mongoose");

mongoose.connect(process.env.CONNECTION_STRING)
    .then(() => console.log("DB connected successfully"));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});