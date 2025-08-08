const db = require("./db.service");

async function getInterestList(shop) {
  const sql = `SELECT * FROM interest WHERE shop = ?`;
  let data = await db.query(sql, [shop]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

module.exports = {
  getInterestList,
};
