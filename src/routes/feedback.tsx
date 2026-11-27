import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { MessageSquare, Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { NativeSelect } from "@/components/native-select";
import { container, PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitFeedback } from "@/lib/feedback.functions";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/feedback")({
  head: () => pageHead("Feedback", "Share feedback to help improve BISConnect."),
  component: FeedbackPage,
});

const TOPICS = ["General", "Product search", "Standards", "Testing", "Certification", "Laboratories"];

function FeedbackPage() {
  const send = useServerFn(submitFeedback);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: () => send({ data: { name, email, topic, rating, message } }),
    onSuccess: (res) => {
      if (!res.ok) return setError("Your feedback could not be saved. Please try again.");
      toast.success("Thank you! Your feedback was sent.");
      setMessage("");
    },
    onError: () => setError("Please check your email address and message, then try again."),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (message.trim().length < 5) return setError("Please write at least a few words of feedback.");
    mutation.mutate();
  }

  return (
    <>
      <PageHeader icon={MessageSquare} title="Feedback" description="Tell us what worked, what was confusing and what you would like to see next." />
      <div className={`${container} py-8`}>
        <form onSubmit={onSubmit} className="max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fb-name" className="mb-1.5 block text-sm font-medium">Name (optional)</label>
              <Input id="fb-name" maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="fb-email" className="mb-1.5 block text-sm font-medium">Email (optional)</label>
              <Input id="fb-email" type="email" maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div>
            <label htmlFor="fb-topic" className="mb-1.5 block text-sm font-medium">Topic</label>
            <NativeSelect id="fb-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
              {TOPICS.map((t) => <option key={t}>{t}</option>)}
            </NativeSelect>
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium">Rating</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" aria-label={`${n} star${n > 1 ? "s" : ""}`} aria-pressed={rating === n} onClick={() => setRating(n)} className="cursor-pointer rounded-md p-1 transition-transform hover:scale-110">
                  <Star className={cn("size-7 text-input", n <= rating && "fill-saffron text-saffron")} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="fb-message" className="mb-1.5 block text-sm font-medium">Your feedback</label>
            <Textarea id="fb-message" rows={5} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
          {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Sending…" : "Send feedback"}
          </Button>
        </form>
      </div>
    </>
  );
}
