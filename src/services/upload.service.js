exports.formatSingleFileResponse = (file, folder) => {
  return {
    fileName: file.filename,
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    path: `/uploads/${folder}/${file.filename}`
  };
};

exports.formatMultipleFilesResponse = (files, folder) => {
  return files.map((file) => ({
    fileName: file.filename,
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    path: `/uploads/${folder}/${file.filename}`
  }));
};