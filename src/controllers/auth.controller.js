const authService = require("../services/auth.service");
const { logAudit } = require("../utils/auditLogger");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const data = await authService.loginUser(email, password);

    await logAudit({
      req: {
        ...req,
        user: {
          _id: data?.user?._id || data?._id || null,
          name: data?.user?.name || data?.name || email || "Unknown User",
          roleName:
            data?.user?.role?.name ||
            data?.user?.roleName ||
            data?.role?.name ||
            data?.roleName ||
            "Admin",
        },
      },
      action: "LOGIN",
      module: "AUTH",
      description: `User ${data?.user?.name || data?.name || email} logged in successfully`,
      metadata: {
        email,
        userId: data?.user?._id || data?._id || null,
      },
    });

    res.json({
      success: true,
      message: "Login successful",
      data,
    });
  } catch (error) {
    await logAudit({
      req,
      action: "FAILED_LOGIN_ATTEMPT",
      module: "AUTH",
      description: `Failed login attempt for email ${req.body?.email || ""}`,
      status: "FAILED",
      metadata: {
        email: req.body?.email || "",
        error: error.message,
      },
    });

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};