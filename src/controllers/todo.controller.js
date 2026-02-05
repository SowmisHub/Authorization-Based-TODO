const supabase = require("../config/supabase");

exports.createTodo = async (req, res) => {
  const { title } = req.body;
  const userId = req.user.userId;

  const { error } = await supabase
    .from("todos")
    .insert([{ title, user_id: userId }]);

  if (error) return res.status(400).json({ message: error.message });

  res.status(201).json({ message: "Todo created" });
};

exports.getTodos = async (req, res) => {
  const userId = req.user.userId;

  const { data, error } = await supabase
    .from("todos")
    .select("*")
    .eq("user_id", userId);

  if (error) return res.status(400).json({ message: error.message });

  res.json(data);
};

exports.updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;
  const userId = req.user.userId;

  const { data } = await supabase
    .from("todos")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (!data)
    return res.status(403).json({ message: "Unauthorized access" });

  await supabase
    .from("todos")
    .update({ title, completed })
    .eq("id", id);

  res.json({ message: "Todo updated" });
};

exports.deleteTodo = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  const { data } = await supabase
    .from("todos")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (!data)
    return res.status(403).json({ message: "Unauthorized access" });

  await supabase.from("todos").delete().eq("id", id);

  res.json({ message: "Todo deleted" });
};
