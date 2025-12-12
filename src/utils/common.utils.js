exports.mergeErrors = function (errors) {
    var mergedErrors = {};
  
    for (const key in errors) {
      var param = errors[key]["param"];
      var msg = errors[key]["msg"];
      var location = errors[key]["location"];
      if (!mergedErrors[param]) {
        // Initialize the parameter object if it doesn't exist
        mergedErrors[param] = {
          location,
          param,
          msg: [],
        };
      }
      mergedErrors[param].msg.push(msg);
    }
    var returnArray = [];
  
    for (const key in mergedErrors) {
      returnArray.push({
        param: mergedErrors[key]["param"],
        location: mergedErrors[key]["location"],
        msg: mergedErrors[key]["msg"].join(" | "),
      });
    }
    return returnArray;
  };
  