const userService = require("../services/user.service");
const { logAudit } = require("../utils/auditLogger");

exports.createUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);

    await logAudit({
      req,
      action: "USER_CREATED",
      module: "USERS",
      description: `Created user ${user.name}`,
      metadata: {
        userId: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType,
      },
    });

    res.status(201).json({ success: true, data: user });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_CREATED",
      module: "USERS",
      description: `Failed to create user with email ${req.body?.email || ""}`,
      status: "FAILED",
      metadata: {
        email: req.body?.email,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const data = await userService.listUsers(req.query);
    res.json({ success: true, ...data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getUser = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const oldUser = await userService.getUserById(req.params.id);
    const user = await userService.updateUser(req.params.id, req.body);

    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "USERS",
      description: `Updated user ${user.name}`,
      metadata: {
        userId: user._id,
        oldValues: {
          name: oldUser?.name,
          email: oldUser?.email,
          userType: oldUser?.userType,
          role: oldUser?.role?._id || oldUser?.role || null,
        },
        newValues: {
          name: user?.name,
          email: user?.email,
          userType: user?.userType,
          role: user?.role?._id || user?.role || null,
        },
      },
    });

    if (
      req.body.role &&
      String(oldUser?.role?._id || oldUser?.role || "") !==
        String(req.body.role)
    ) {
      await logAudit({
        req,
        action: "ROLE_CHANGED",
        module: "USERS",
        description: `Changed role for user ${user.name}`,
        metadata: {
          userId: user._id,
          oldRole: oldUser?.role?._id || oldUser?.role || null,
          newRole: req.body.role,
        },
      });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "USERS",
      description: `Failed to update user ${req.params.id}`,
      status: "FAILED",
      metadata: {
        userId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updatePermissions = async (req, res) => {
  try {
    const user = await userService.updatePermissions(
      req.params.id,
      req.body.permissions || []
    );

    await logAudit({
      req,
      action: "PERMISSION_CHANGED",
      module: "PERMISSIONS",
      description: `Updated permissions for ${user.name}`,
      metadata: {
        userId: user._id,
        permissions: user.permissions,
      },
    });

    res.json({ success: true, data: user });
  } catch (error) {
    await logAudit({
      req,
      action: "PERMISSION_CHANGED",
      module: "PERMISSIONS",
      description: `Failed to update permissions for user ${req.params.id}`,
      status: "FAILED",
      metadata: {
        userId: req.params.id,
        permissions: req.body?.permissions || [],
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateAccess = async (req, res) => {
  try {
    const oldUser = await userService.getUserById(req.params.id);
    const user = await userService.updateAccess(req.params.id, req.body.access || {});

    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "USERS",
      description: `Updated access for ${user.name}`,
      metadata: {
        userId: user._id,
        oldAccess: oldUser?.access || {},
        newAccess: user?.access || {},
      },
    });

    res.json({ success: true, data: user });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "USERS",
      description: `Failed to update access for user ${req.params.id}`,
      status: "FAILED",
      metadata: {
        userId: req.params.id,
        access: req.body?.access || {},
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateNotifications = async (req, res) => {
  try {
    const user = await userService.updateNotifications(
      req.params.id,
      req.body.notifications || {}
    );

    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "USERS",
      description: `Updated notifications for ${user.name}`,
      metadata: {
        userId: user._id,
        notifications: user.notifications,
      },
    });

    res.json({ success: true, data: user });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "USERS",
      description: `Failed to update notifications for user ${req.params.id}`,
      status: "FAILED",
      metadata: {
        userId: req.params.id,
        notifications: req.body?.notifications || {},
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deactivateUser = async (req, res) => {
  try {
    const user = await userService.deactivateUser(req.params.id);

    await logAudit({
      req,
      action: "USER_DEACTIVATED",
      module: "USERS",
      description: `Deactivated user ${user.name}`,
      metadata: {
        userId: user._id,
        name: user.name,
        email: user.email,
      },
    });

    res.json({ success: true, data: user });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_DEACTIVATED",
      module: "USERS",
      description: `Failed to deactivate user ${req.params.id}`,
      status: "FAILED",
      metadata: {
        userId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.activateUser = async (req, res) => {
  try {
    const user = await userService.activateUser(req.params.id);

    await logAudit({
      req,
      action: "USER_ACTIVATED",
      module: "USERS",
      description: `Activated user ${user.name}`,
      metadata: {
        userId: user._id,
        name: user.name,
        email: user.email,
      },
    });

    res.json({ success: true, data: user });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_ACTIVATED",
      module: "USERS",
      description: `Failed to activate user ${req.params.id}`,
      status: "FAILED",
      metadata: {
        userId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await userService.deleteUser(req.params.id);

    await logAudit({
      req,
      action: "USER_DELETED",
      module: "USERS",
      description: `Deleted user ${user.name}`,
      metadata: {
        userId: user._id,
        name: user.name,
        email: user.email,
      },
    });

    res.json({
      success: true,
      data: "User deleted successfully",
    });
  } catch (err) {
    await logAudit({
      req,
      action: "USER_DELETED",
      module: "USERS",
      description: `Failed to delete user ${req.params.id}`,
      status: "FAILED",
      metadata: {
        userId: req.params.id,
        error: err.message,
      },
    });

    next(err);
  }
};