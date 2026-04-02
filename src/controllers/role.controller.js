const roleService = require("../services/role.service");
const { logAudit } = require("../utils/auditLogger");

// Create Role
exports.createRole = async (req, res) => {
  try {
    const role = await roleService.createRole(req.body);

    await logAudit({
      req,
      action: "ROLE_CREATED",
      module: "ROLES",
      description: `Role created: ${role?.name}`,
      metadata: {
        roleId: role?._id,
        name: role?.name,
        permissions: role?.permissions || [],
      },
    });

    res.status(201).json(role);
  } catch (error) {
    await logAudit({
      req,
      action: "ROLE_CREATED",
      module: "ROLES",
      description: `Failed to create role`,
      status: "FAILED",
      metadata: {
        payload: req.body,
        error: error.message,
      },
    });

    res.status(500).json({ message: error.message });
  }
};

// Get All Roles
exports.getAllRoles = async (req, res) => {
  try {
    const roles = await roleService.getAllRoles();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Role By ID
exports.getRoleById = async (req, res) => {
  try {
    const role = await roleService.getRoleById(req.params.id);

    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.json(role);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Role
exports.updateRole = async (req, res) => {
  try {
    const oldRole = await roleService.getRoleById(req.params.id);
    const role = await roleService.updateRole(req.params.id, req.body);

    if (!role) {
      await logAudit({
        req,
        action: "ROLE_UPDATED",
        module: "ROLES",
        description: `Role not found for update ${req.params.id}`,
        status: "FAILED",
        metadata: {
          roleId: req.params.id,
        },
      });

      return res.status(404).json({ message: "Role not found" });
    }

    await logAudit({
      req,
      action: "ROLE_UPDATED",
      module: "ROLES",
      description: `Role updated: ${role?.name}`,
      metadata: {
        roleId: role?._id,
        oldValues: {
          name: oldRole?.name,
          permissions: oldRole?.permissions || [],
        },
        newValues: {
          name: role?.name,
          permissions: role?.permissions || [],
        },
      },
    });

    if (JSON.stringify(oldRole?.permissions || []) !== JSON.stringify(role?.permissions || [])) {
      await logAudit({
        req,
        action: "PERMISSION_CHANGED",
        module: "PERMISSIONS",
        description: `Permissions changed for role ${role?.name}`,
        metadata: {
          roleId: role?._id,
          oldPermissions: oldRole?.permissions || [],
          newPermissions: role?.permissions || [],
        },
      });
    }

    res.json(role);
  } catch (error) {
    await logAudit({
      req,
      action: "ROLE_UPDATED",
      module: "ROLES",
      description: `Failed to update role ${req.params.id}`,
      status: "FAILED",
      metadata: {
        roleId: req.params.id,
        payload: req.body,
        error: error.message,
      },
    });

    res.status(500).json({ message: error.message });
  }
};

// Delete Role
exports.deleteRole = async (req, res) => {
  try {
    const role = await roleService.getRoleById(req.params.id);

    await roleService.deleteRole(req.params.id);

    await logAudit({
      req,
      action: "ROLE_DELETED",
      module: "ROLES",
      description: `Role deleted: ${role?.name || req.params.id}`,
      metadata: {
        roleId: req.params.id,
        name: role?.name,
        permissions: role?.permissions || [],
      },
    });

    res.json({ message: "Role deleted successfully" });
  } catch (error) {
    await logAudit({
      req,
      action: "ROLE_DELETED",
      module: "ROLES",
      description: `Failed to delete role ${req.params.id}`,
      status: "FAILED",
      metadata: {
        roleId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ message: error.message });
  }
};