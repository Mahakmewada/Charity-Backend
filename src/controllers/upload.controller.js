const uploadService = require("../services/upload.service");

exports.uploadSingleFile = async (req, res) => {
  try {
    console.log('==>reqqqq',req.body)
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    const folder = req.body.folder || "common";
    const fileData = uploadService.formatSingleFileResponse(req.file, folder);

    return res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      data: fileData
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.uploadMultipleFiles = async (req, res) => {
  try {
    if (!req.files || !req.files.length) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded"
      });
    }

    const folder = req.body.folder || "common";
    const filesData = uploadService.formatMultipleFilesResponse(req.files, folder);

    return res.status(200).json({
      success: true,
      message: "Files uploaded successfully",
      data: filesData
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};