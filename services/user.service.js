const db = require("./db.service");
const moment = require("moment");
const sha1 = require("sha1");

async function checkUser(token, shop) {
  const sql = `SELECT u.id AS user, sm.shop FROM user AS u 
    INNER JOIN session AS s ON s.user = u.id
    INNER JOIN shop_member AS sm ON sm.user = u.id
    WHERE session.token = ? AND sm.shop = ?`;
  let data = await db.query(sql, [token, shop]);
  if (data.length > 0) {
    return { error: 0, data: data[0] };    
  } else {
    return { error: 0, data: null };    
  }
}

async function signIn(username, password) {
  const sql = `SELECT u.*, ut.name AS type_name, sm.shop FROM user AS u
    INNER JOIN user_type AS ut ON ut.id = u.type
    INNER JOIN shop_member AS sm ON sm.user = u.id 
    WHERE u.username = ? AND u.password = ?`;
  let data = await db.query(sql, [username, password]);
  if (data.length > 0) {
    await createSession(data[0].id);
    Object.assign((data[0]), {
      token: await getSession(data[0].id)
    });
    return { error: 0, data: data[0] };
  } else {
    return { error: 1, errmsg: 'The username or password is not correct.' };
  }
}

async function createSession(user) {
  const token = sha1(moment().format("YYYY-MM-DD HH:mm:ss") + " pawn_shop");
  const sql = `INSERT INTO session (user, token) VALUES (?, ?)`;
  let data = await db.query(sql, [user, token]);
  if (data) {
    return { error: 0, insertId: data.insertId };
  } else {
    return { error: 1, data };
  }
}

async function getSession(user) {
  const sql = `SELECT * FROM session WHERE user = ? ORDER BY id DESC LIMIT 1`;
  let data = await db.query(sql, [user]);
  if (data.length > 0) {
    return data[0].token;
  } else {
    return null;
  }
}

async function checkPermission(token, shop) {
  const sql = `SELECT se.token, se.user FROM session AS se
    INNER JOIN user AS u ON u.id = se.user
    INNER JOIN shop_member AS sm ON sm.user = u.id
    WHERE se.token = ? AND sm.shop = ?`;
  let data = await db.query(sql, [token, shop]);
  if (data.length > 0) {
    return true
  } else {
    return false;
  }
}

module.exports = {
  checkUser,
  signIn,
  checkPermission
};
