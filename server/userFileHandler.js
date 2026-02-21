const fs = require("fs");
const path = require("path");

const usersPath = path.join(__dirname, "./users.json");

const readUserData = async () => {
    try {
        if (!fs.existsSync(usersPath)) {
            return { users: [] };
        }

        const raw = fs.readFileSync(usersPath, "utf-8");

        if (!raw) return { users: [] };

        return JSON.parse(raw);

    } catch (err) {
        console.error("Error reading users.json:", err);
        return { users: [] };
    }
};

function writeUserData(data) {
    fs.writeFileSync(usersPath, JSON.stringify(data, null, 2));
}

async function saveOrUpdateUser(parsed) {
    const data = await readUserData();

    const existingIndex = data.users.findIndex(
        (u) => u.userId === parsed.userId
    );

    const userObj = {
        userId: parsed.userId,
        userName: parsed.userName,
        fcm_token: parsed.fcm_token,
    };
    console.log(' user Obj ' , userObj);
    

    if (existingIndex !== -1) {
        data.users[existingIndex] = userObj;
        console.log('old user updated ');

    } else {
        data.users.push(userObj);
        console.log('new user allocated ');
    }

    writeUserData(data);
}



module.exports = {
    readUserData,
    saveOrUpdateUser,
};