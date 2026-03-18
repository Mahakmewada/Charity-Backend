const { Appointment, Client } = require("../models/appointment.model");

exports.createAppointment = async (data) => {

  const appointment = await Appointment.create(data);

  return appointment;
};


exports.createWalkin = async (data) => {

  const { name, email, phone, serviceId, appointmentDate, appointmentTime } = data;

  const client = await Client.create({
    name,
    email,
    phone
  });

  const appointment = await Appointment.create({
    clientId: client._id,
    serviceId,
    appointmentDate,
    appointmentTime,
    status: "Walk-in",
    type: "walkin"
  });

  return appointment;
};

exports.createPublicAppointment = async (data) => {
  const {
    name,
    email,
    phone,
    serviceId,
    appointmentDate,
    appointmentTime,
  } = data;

  if (!name || !phone || !serviceId || !appointmentDate || !appointmentTime) {
    throw new Error("name, phone, serviceId, appointmentDate, appointmentTime are required");
  }

  let client = null;

  if (email) {
    client = await Client.findOne({ email });
  }

  if (!client && phone) {
    client = await Client.findOne({ phone });
  }

  if (!client) {
    client = await Client.create({
      name,
      email,
      phone,
    });
  }

  const appointment = await Appointment.create({
    clientId: client._id,
    serviceId,
    appointmentDate,
    appointmentTime,
    status: "Scheduled", 
    type: "appointment",    
  });

  return {
    client,
    appointment,
  };
};

exports.getAppointments = async (query) => {

  const filter = {};

  if (query.serviceId) filter.serviceId = query.serviceId;

  if (query.status) filter.status = query.status;

  if (query.date) {
    filter.appointmentDate = new Date(query.date);
  }

  const appointments = await Appointment.find(filter)
    .populate("clientId")
    .populate("serviceId")
    .sort({ appointmentDate: -1 });

  return appointments;
};


exports.updateAppointment = async (id, data) => {

  const appointment = await Appointment.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );

  return appointment;
};


exports.deleteAppointment = async (id) => {

  await Appointment.findByIdAndDelete(id);

  return true;
};

exports.getClients = async (query) => {

  const filter = {};

  if (query.search) {
    filter.name = {
      $regex: query.search,
      $options: "i"
    };
  }

  const clients = await Client.find(filter).sort({ createdAt: -1 });

  return clients;
};