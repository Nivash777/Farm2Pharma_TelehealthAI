import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'farm2pharma_dev_secret';

export const protect = (allowedRole) => (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized, no token provided.' });
    }
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (allowedRole && decoded.role !== allowedRole) {
      return res.status(403).json({ message: 'Access forbidden for this role.' });
    }

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

export const generateToken = (id, role) => {
  return jwt.sign({ id, role }, JWT_SECRET, { expiresIn: '7d' });
};
