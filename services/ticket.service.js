const moment = require("moment");
const db = require("./db.service");

async function getNumberTypeList() {
  const sql = `SELECT * FROM number_type`;
  let data = await db.query(sql);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function addTicket(date, shop, partner, value) {
  const query = []
  for (const element of value) {
    query.push([date, shop, partner, element.number, element.price, element.type]);
  }
  const sql = `INSERT INTO ticket (date, shop, partner, number, price, ticket_type) VALUES ?`;
  let data = await db.query(sql, [query]);
  if (data) {
    return { error: 0, insertId: data.insertId };
  } else {
    return { error: 1, data };
  }
}

async function getTicketList(uid, date) {
  const sql = `SELECT t.id, t.date, t.partner, sp.name AS partner_name, t.number, t.price, t.ticket_type AS type, tt.name AS type_name, t.created
    FROM ticket AS t
    INNER JOIN shop_partner AS sp ON sp.id = t.partner
    INNER JOIN ticket_type AS tt ON tt.id = t.ticket_type
    INNER JOIN shop_member AS sm ON sm.shop = t.shop
    INNER JOIN user AS u ON u.id = sm.user
    WHERE u.uid = ? AND t.date = ?
    ORDER BY t.created DESC`;
  let data = await db.query(sql, [uid, date]);
  if (data) {
    let two_top = 0;
    let two_down = 0;
    let two_back = 0;
    let three_top = 0;
    let three_down = 0;
    let three_back = 0;
    for (const element of data) { 
      const number_str = element.number.toString();     
      if (number_str.length == 2) {
        if (element.type == 1) {
          two_top += element.price;
        } else if (element.type == 2) {
          two_down += element.price;
        } else if (element.type == 3) {
          two_back += element.price;
        }
      } else if (number_str.length == 3) {
        if (element.type == 1) {
          three_top += element.price;
        } else if (element.type == 2) {
          three_down += element.price;
        } else if (element.type == 3) {
          three_back += element.price;
        }
      }
      Object.assign((element), {
        date: moment(element.date).format('YYYY-MM-DD'),
        created: moment(element.created).format('YYYY-MM-DD HH:mm')
      });
    }
    const value = {
      two_top,
      two_down,
      two_back,
      three_top,
      three_down,
      three_back,
      total_two: two_top + two_down + two_back,
      total_three: three_top + three_down + three_back,
      total_all: (two_top + two_down + two_back) + (three_top + three_down + three_back),
      details: data
    }
    return { error: 0, data: value };
  } else {
    return { error: 1, data: [] };
  }
}

async function getTicketByNumber(uid, date, number) {
  const sql = `SELECT t.id, t.date, t.partner, sp.name AS partner_name, t.number, t.price, t.ticket_type AS type, tt.name AS type_name, t.created
    FROM ticket AS t
    INNER JOIN shop_partner AS sp ON sp.id = t.partner
    INNER JOIN ticket_type AS tt ON tt.id = t.ticket_type
    INNER JOIN shop_member AS sm ON sm.shop = t.shop
    INNER JOIN user AS u ON u.id = sm.user
    WHERE u.uid = ? AND t.date = ? AND t.number = ?`
  let data = await db.query(sql, [uid, date, number]);
  if (data) {
    let top = 0;
    let down = 0;
    let back = 0;
    for (const element of data) {
      if (element.type == 1) {
        top += element.price;
      } else if (element.type == 2) {
        down += element.price;
      } else if (element.type == 3) {
        back += element.price;
      }
    }
    const value = {
      number,
      top,
      down,
      back
    }
    return { data: value };
  } else {
    return { data: null };
  }
}

async function getDateTicket(uid) {
  const sql = `SELECT t.date FROM ticket AS t 
    INNER JOIN shop_member AS sm ON sm.shop = t.shop
    INNER JOIN user AS u ON u.id = sm.user
    WHERE u.uid = ?
    GROUP By t.date
    ORDER BY t.date DESC`;
  let data = await db.query(sql, [uid]);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function deleteTicket(ticket) {
  const sql = `DELETE from ticket WHERE id = ?`;
  let data = await db.query(sql, [ticket]);
  if (data) {
    return { error: 0, affectedRows: data.affectedRows };
  } else {
    return { error: 1, data };
  }
}

async function getTicketTypeList() {
  const sql = `SELECT * FROM ticket_type`;
  let data = await db.query(sql);
  if (data.length > 0) {
    return { error: 0, data: data };
  } else {
    return { error: 0, data: [] };
  }
}

async function updateTicket(ticket, partner, price, type) {
  const sql = `UPDATE ticket SET partner = ?, price = ?, ticket_type = ? WHERE id = ?`;
  let data = await db.query(sql, [partner, price, type, ticket]);
  if (data) {
    return { error: 0, affectedRows: data.affectedRows };
  } else {
    return { error: 1, data };
  }
}


module.exports = {
  getNumberTypeList,
  addTicket,
  getTicketList,
  getTicketByNumber,
  getDateTicket,
  deleteTicket,
  getTicketTypeList,
  updateTicket
};
