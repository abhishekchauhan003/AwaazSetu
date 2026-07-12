// Standardize API responses
const standardizeResponse = (req, res, next) => {
  // Store the original res.json function
  const originalJson = res.json;

  // Override res.json to standardize the response format
  res.json = function (data) {
    let standardizedResponse;

    // If it's an error response (from catch blocks or error statuses)
    if (data.error || data.message?.toLowerCase().includes('error') || res.statusCode >= 400) {
      standardizedResponse = {
        success: false,
        message: data.message || data.error || 'An error occurred',
        error: data.error || data.message || 'Unknown error',
      };
    }
    // If it's a success response
    else {
      standardizedResponse = {
        success: true,
        message: data.message || 'Operation successful',
        data: data.user || data.department || data,
      };

      // Handle user auth responses
      if (data.Utoken) {
        standardizedResponse.Utoken = data.Utoken;
        if (data.user) {
          standardizedResponse.user = {
            ...data.user,
            role: 'user'
          };
        }
      }

      // Handle department auth responses
      if (data.token) {
        standardizedResponse.token = data.token;
        if (data.department) {
          standardizedResponse.user = {
            ...data.department,
            role: 'department'
          };
        }
      }
    }

    // Call the original res.json with our standardized response
    return originalJson.call(this, standardizedResponse);
  };

  next();
};

export default standardizeResponse;
