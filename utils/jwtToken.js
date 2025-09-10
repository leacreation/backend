export const generateToken = (user, message, statusCode, res) => {
  const token = user.generateJsonWebToken();

  let cookieName = 'userToken';
  if (user.role === 'Admin') cookieName = 'adminToken';
  else if (user.role === 'Client') cookieName = 'clientToken';

  // Assure-toi d'avoir un nombre et pas une chaîne vide
  const days = parseInt(process.env.COOKIE_EXPIRE, 10) || 7;

  res
    .status(statusCode)
    .cookie(cookieName, token, {
      expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // cookie HTTPS en prod
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    })
    .json({
      success: true,
      message,
      user,
      token,
    });
};
