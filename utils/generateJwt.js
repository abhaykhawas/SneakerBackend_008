const jwt = require('jsonwebtoken');

const genarateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

module.exports = genarateToken