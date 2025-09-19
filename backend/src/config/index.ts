const config = {
  jwtSecret: process.env.JWT_SECRET || 'devsecret',
  bcryptSaltRounds: 10,
};

export default config;
