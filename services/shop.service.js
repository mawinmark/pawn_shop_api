const db = require("./db.service");
const CryptoJS = require("crypto-js");

async function getShop(uid) {
  const sql = `SELECT sm.* FROM shop_member AS sm
    INNER JOIN user AS u ON u.id = sm.user
    WHERE u.uid = ? `;
  let data = await db.query(sql, [uid]);
  if (data.length > 0) {
    return { error: 0, data: data[0] };
  } else {
    return { error: 0, data: null };
  }
}

async function getInterestList(shop) {
  const sql = `SELECT * FROM interest WHERE shop = ?`;
  let data = await db.query(sql, [shop]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}


async function getItemList(shop) {
  const sql = `SELECT * FROM item WHERE shop = ?`;
  let data = await db.query(sql, [shop]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function getGoldPercenList(shop) {
  const sql = `SELECT * FROM item_gold_percen WHERE shop = ?`;
  let data = await db.query(sql, [shop]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function getItemUnitList(shop) {
  const sql = `SELECT * FROM item_unit WHERE shop = ?`;
  let data = await db.query(sql, [shop]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function getItemWeightList(shop) {
  const sql = `SELECT * FROM item_weight WHERE shop = ?`;
  let data = await db.query(sql, [shop]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function getCustomerList(shop) {
  const sql = `SELECT * FROM customer WHERE shop = ?`;
  let data = await db.query(sql, [shop]);
  if (data.length > 0) {
    return { error: 0, data: CryptoJS.AES.encrypt(JSON.stringify(data), '!pawn_shop-2025').toString() };
  } else {
    return { error: 0, data: [] };
  }
}

module.exports = {
  getShop,
  getInterestList,
  getItemList,
  getGoldPercenList,
  getItemUnitList,
  getItemWeightList,
  getCustomerList
};
