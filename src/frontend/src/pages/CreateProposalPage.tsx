import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Heart, Copy, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCreateProposal } from '@/hooks/useQueries';
import { encodeProposalId } from '@/lib/proposalIdCodec';

export default function CreateProposalPage() {
  const navigate = useNavigate();
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const createProposal = useCreateProposal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!recipientName.trim() || !message.trim()) {
      return;
    }

    try {
      const id = await createProposal.mutateAsync({
        recipientName: recipientName.trim(),
        message: message.trim(),
        senderName: senderName.trim() || null,
      });

      const encodedId = encodeProposalId(id);
      const link = `${window.location.origin}/p/${encodedId}`;
      setGeneratedLink(link);
    } catch (error) {
      console.error('Failed to create proposal:', error);
    }
  };

  const handleCopy = async () => {
    if (generatedLink) {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setRecipientName('');
    setSenderName('');
    setMessage('');
    setGeneratedLink('');
    setCopied(false);
  };

  if (generatedLink) {
    return (
      <Card className="border-2 border-rose-200 dark:border-rose-800 shadow-2xl bg-white/95 dark:bg-rose-950/95 backdrop-blur">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="p-4 bg-rose-100 dark:bg-rose-900 rounded-full">
              <Heart className="w-12 h-12 text-rose-600 dark:text-rose-400 fill-rose-600 dark:fill-rose-400" />
            </div>
          </div>
          <CardTitle className="text-3xl text-rose-700 dark:text-rose-300">
            Your Proposal Link is Ready!
          </CardTitle>
          <CardDescription className="text-base text-rose-600/80 dark:text-rose-400/80">
            Share this special link with {recipientName}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="link" className="text-rose-700 dark:text-rose-300 font-medium">
              Your Shareable Link
            </Label>
            <div className="flex gap-2">
              <Input
                id="link"
                value={generatedLink}
                readOnly
                className="font-mono text-sm bg-rose-50 dark:bg-rose-900/50 border-rose-300 dark:border-rose-700"
              />
              <Button
                onClick={handleCopy}
                variant="outline"
                size="icon"
                className="shrink-0 border-rose-300 dark:border-rose-700 hover:bg-rose-100 dark:hover:bg-rose-900"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                )}
              </Button>
            </div>
            {copied && (
              <Alert className="border-green-300 bg-green-50 dark:bg-green-950/50">
                <Check className="w-4 h-4 text-green-600" />
                <AlertDescription className="text-green-700 dark:text-green-400">
                  Link copied to clipboard!
                </AlertDescription>
              </Alert>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleReset}
              variant="outline"
              className="flex-1 border-rose-300 dark:border-rose-700 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300"
            >
              Create Another
            </Button>
            <Button
              onClick={() => navigate({ to: `/p/${encodeProposalId(new Uint8Array())}` })}
              className="flex-1 bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-800"
            >
              Preview
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-rose-200 dark:border-rose-800 shadow-2xl bg-white/95 dark:bg-rose-950/95 backdrop-blur">
      <CardHeader className="text-center space-y-2">
        <div className="flex justify-center gap-2">
          <Sparkles className="w-8 h-8 text-rose-500 animate-pulse" />
          <Heart className="w-8 h-8 text-rose-600 dark:text-rose-400 fill-rose-600 dark:fill-rose-400" />
          <Sparkles className="w-8 h-8 text-rose-500 animate-pulse" />
        </div>
        <CardTitle className="text-3xl text-rose-700 dark:text-rose-300">
          Create Your Valentine Proposal
        </CardTitle>
        <CardDescription className="text-base text-rose-600/80 dark:text-rose-400/80">
          Craft a heartfelt message and get a shareable link
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="recipient" className="text-rose-700 dark:text-rose-300 font-medium">
              To (Recipient Name) <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="recipient"
              placeholder="Their name..."
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              required
              className="border-rose-300 dark:border-rose-700 focus:ring-rose-500 focus:border-rose-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="sender" className="text-rose-700 dark:text-rose-300 font-medium">
              From (Your Name) <span className="text-rose-400 text-sm">(optional)</span>
            </Label>
            <Input
              id="sender"
              placeholder="Your name..."
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="border-rose-300 dark:border-rose-700 focus:ring-rose-500 focus:border-rose-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-rose-700 dark:text-rose-300 font-medium">
              Your Message <span className="text-rose-500">*</span>
            </Label>
            <Textarea
              id="message"
              placeholder="Write your heartfelt message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={6}
              className="border-rose-300 dark:border-rose-700 focus:ring-rose-500 focus:border-rose-500 resize-none"
            />
          </div>

          {createProposal.isError && (
            <Alert variant="destructive">
              <AlertDescription>
                Failed to create proposal. Please try again.
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            disabled={createProposal.isPending || !recipientName.trim() || !message.trim()}
            className="w-full bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-800 text-white font-medium py-6 text-lg"
          >
            {createProposal.isPending ? (
              <>
                <Heart className="w-5 h-5 mr-2 animate-pulse" />
                Creating Your Link...
              </>
            ) : (
              <>
                <Heart className="w-5 h-5 mr-2 fill-white" />
                Generate Proposal Link
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
