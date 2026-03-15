import { useState } from "react";
import { motion } from "framer-motion";
import { X, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Sidebar from "@/components/Sidebar";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";

const CreatePoll = () => {
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const addOption = () => {
    if (options.length < 6) setOptions([...options, ""]);
  };

  const removeOption = (index: number) => {
    if (options.length > 2) setOptions(options.filter((_, i) => i !== index));
  };

  const updateOption = (index: number, value: string) => {
    setOptions(options.map((o, i) => (i === index ? value : o)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || options.some(o => !o.trim())) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      const response = await axios.post("http://localhost:5000/api/create-poll", {
        question,
        options: options.filter(o => o.trim()), // remove empty options
      });
      toast.success("Poll created successfully!");
      navigate("/dashboard");
    } catch (error) {
      toast.error("Failed to create poll. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-60 p-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">Create a Poll</h1>
          <p className="text-sm text-muted-foreground mb-8">Ask your audience anything</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="question">Question</Label>
              <Input
                id="question"
                placeholder="What do you want to ask?"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                className="text-base"
              />
            </div>

            <div className="space-y-3">
              <Label>Options</Label>
              {options.map((option, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Input
                    placeholder={`Option ${i + 1}`}
                    value={option}
                    onChange={e => updateOption(i, e.target.value)}
                  />
                  {options.length > 2 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeOption(i)}>
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </motion.div>
              ))}

              {options.length < 6 && (
                <Button type="button" variant="outline" onClick={addOption} className="w-full">
                  <PlusCircle className="w-4 h-4 mr-1" />
                  Add Option
                </Button>
              )}
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full">
              Create Poll
            </Button>
          </form>
        </motion.div>
      </main>
    </div>
  );
};

export default CreatePoll;
