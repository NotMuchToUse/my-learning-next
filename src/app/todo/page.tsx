"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface TodoProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  todoTitle: string;
}

interface TodoStateActions {
  id: number;
  title: string;
  todo: string;
  checked: boolean;
}

export default function Page() {
  const [title, setTitle] = useState("");
  const [todo, setTodo] = useState("");

  const [action, setAction] = useState<TodoStateActions[]>(() => {
    if (typeof window !== "undefined") {
      const save = localStorage.getItem("my-todo");
      return save ? JSON.parse(save) : [];
    }

    return [];
  });

  //   useEffect(() => {
  //     const save = localStorage.getItem("my-todo");
  //     if (save) {
  //       setAction(JSON.parse(save));
  //     }
  //   }, []);

  useEffect(() => {
    localStorage.setItem("my-todo", JSON.stringify(action));
  }, [action]);

  const addNewTodo = () => {
    if (!title.trim() && !todo.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: title,
      todo: todo,
      checked: false,
    };

    setAction([...action, newTodo]);
    setTitle("");
    setTodo("");
  };

  return (
    <section className="w-full h-screen">
      <div className="container mx-auto flex justify-center p-10">
        <Card className="w-[500px]">
          <CardHeader className="flex flex-col">
            <CardTitle className="text-2xl">📇 Todo app</CardTitle>
            <CardDescription className="text-neutral-600">
              Thêm công việc = happy ? 🤔
            </CardDescription>
            <CardAction className="w-full flex flex-col gap-5">
              <Label>
                Nhập title
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Label>
              <Label>
                Nhập todo
                <Input value={todo} onChange={(e) => setTodo(e.target.value)} />
              </Label>
              <div className="flex justify-center">
                <Button className="cursor-pointer" onClick={addNewTodo}>
                  Tạo todo
                </Button>
              </div>
            </CardAction>
          </CardHeader>
          <CardContent className="flex justify-start my-5">
            {action.map((act) => (
              <Todo
                key={act.id}
                todoTitle={act.title}
                checked={act.checked}
                onCheckedChange={() => {
                  const newTodo = action.map((newAct) => {
                    if (newAct.id === act.id) {
                      return { ...newAct, checked: !newAct.checked };
                    }

                    return newAct;
                  });
                  setAction(newTodo);
                }}
              />
            ))}
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-xs text-neutral-500">
              Mỗi ngày là code là vui 😋
            </p>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

function Todo({ checked, onCheckedChange, todoTitle }: TodoProps) {
  return (
    <div className="flex justify-between w-full py-2 px-3 border rounded-lg shadow-sm">
      <div className="flex gap-3">
        <div className="flex justify-center items-center">
          <Checkbox
            className="cursor-pointer"
            checked={checked}
            onCheckedChange={(checked) => onCheckedChange(checked as boolean)}
          />
        </div>
        <div>
          <span className="text-lg flex items-center gap-2">
            {todoTitle}
            <span className="text-xs text-neutral-500">12/12/2026</span>
          </span>
          <p className="text-sm">Hãy thêm công việc mới của bạn</p>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-3">
        <div className="flex justify-center items-center m-3">
          <button className="cursor-pointer">
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
