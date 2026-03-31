export const getObjectMap = (data, field = "title") => {
  if (data && Array.isArray(data)) {
    const res = {};
    console.log(data, field);

    data.forEach((item) => {
      const meta = {};
      if (field in item) {
        res[item.id] = meta[field] = item[field];
      } else if (item?.meta && field in item.meta) {
        res[item.id] = meta[field] = item.meta[field];
      } else {
        res[item.id] = meta[field] = "";
      }
    });
    return res;
  } else {
    return [];
  }
};
