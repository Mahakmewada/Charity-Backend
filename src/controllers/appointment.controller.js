const appointmentService = require("../services/appointment.service");

exports.createAppointment = async (req, res) => {
  try {

    const appointment = await appointmentService.createAppointment(req.body);

    res.status(201).json({
      success: true,
      data: appointment
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


exports.createWalkin = async (req, res) => {
  try {

    const appointment = await appointmentService.createWalkin(req.body);

    res.status(201).json({
      success: true,
      data: appointment
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.createPublicAppointment = async (req, res) => {
  try {
    const result = await appointmentService.createPublicAppointment(req.body);

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAppointments = async (req, res) => {
  try {

    const appointments = await appointmentService.getAppointments(req.query);

    res.json({
      success: true,
      data: appointments
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


exports.updateAppointment = async (req, res) => {
  try {

    const appointment = await appointmentService.updateAppointment(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      data: appointment
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


exports.deleteAppointment = async (req, res) => {
  try {

    await appointmentService.deleteAppointment(req.params.id);

    res.json({
      success: true,
      message: "Appointment deleted"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.getClients = async (req, res) => {

  try {

    const clients = await appointmentService.getClients(req.query);

    res.json({
      success: true,
      data: clients
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};