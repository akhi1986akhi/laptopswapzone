import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import bcrypt from 'bcryptjs';
import dbConnect from './dbConnect';
import User from '@/models/User';

passport.use(
  new LocalStrategy({ usernameField: 'email', passwordField: 'password' }, async (email, password, done) => {
    try {
      await dbConnect();
      const user = await User.findOne({ email: email.toLowerCase().trim() });

      if (!user) return done(null, false, { message: 'Invalid email or password' });
      if (!user.isActive) return done(null, false, { message: 'Account is disabled' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return done(null, false, { message: 'Invalid email or password' });

      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

export default passport;