const db = require("./db.service");
const shopService = require("../services/shop.service");

async function getPartenrList(uid) {
  const sql = `SELECT sp.* FROM shop_partner AS sp
    INNER JOIN shop_member AS sm ON sm.shop = sp.shop
    INNER JOIN user AS u ON u.id = sm.user
    WHERE u.uid = ?`;
  let data = await db.query(sql, [uid]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function addPartner(uid, name) {
  const shop = await shopService.getShop(uid);
  const sql = `INSERT INTO shop_partner (shop, name) VALUES (?,?)`;
  let data = await db.query(sql, [shop.data.shop, name]);
  if (data) {
    return { error: 0, insertId: data.insertId };
  } else {
    return { error: 1, data };
  }
}

module.exports = {
  getPartenrList,
  addPartner,
};
