// src/pages/api/admin/users/[id].js
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { requireAdminApi } from '@/lib/apiAuth';

export default async function handler(req, res) {
  const admin = await requireAdminApi(req, res);
  if (!admin) return;

  const { id } = req.query;

  await dbConnect();

  if (req.method === 'PATCH') {
    try {
      const { role, isActive } = req.body;
      const update = {};

      if (role !== undefined) {
        if (!['admin', 'buyer', 'seller'].includes(role)) {
          return res.status(400).json({ error: 'Invalid role' });
        }
        update.role = role;
      }
      if (isActive !== undefined) {
        update.isActive = isActive;
      }

      // Admin apna khud ka role/status change na kar paye — accidental lockout se bachne ke liye
      if (String(admin._id) === id && (update.role || update.isActive === false)) {
        return res.status(400).json({ error: "You can't change your own role or deactivate yourself" });
      }

      const user = await User.findByIdAndUpdate(id, update, { new: true }).select('-password');
      if (!user) return res.status(404).json({ error: 'User not found' });

      return res.status(200).json({ user });
    } catch (error) {
      console.error('UPDATE_USER_ERROR:', error);
      return res.status(500).json({ error: 'Failed to update user' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      if (String(admin._id) === id) {
        return res.status(400).json({ error: "You can't delete your own account" });
      }

      const user = await User.findByIdAndDelete(id);
      if (!user) return res.status(404).json({ error: 'User not found' });

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('DELETE_USER_ERROR:', error);
      return res.status(500).json({ error: 'Failed to delete user' });
    }
  }

  res.setHeader('Allow', ['PATCH', 'DELETE']);
  res.status(405).json({ error: 'Method not allowed' });
}