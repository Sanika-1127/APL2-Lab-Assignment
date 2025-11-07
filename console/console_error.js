try {
  throw new Error("Invalid input");
} catch (err) {
  console.error("Error caught:", err.message);
}
