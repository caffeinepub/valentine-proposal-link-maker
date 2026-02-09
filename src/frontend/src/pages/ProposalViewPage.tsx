import { useParams } from '@tanstack/react-router';
import { Heart, Sparkles, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetProposal } from '@/hooks/useQueries';
import { decodeProposalId } from '@/lib/proposalIdCodec';

export default function ProposalViewPage() {
  const { id } = useParams({ from: '/p/$id' });
  
  let proposalId: Uint8Array | null = null;
  let decodeError = false;

  try {
    proposalId = decodeProposalId(id);
  } catch (error) {
    decodeError = true;
  }

  const { data: proposal, isLoading, isError } = useGetProposal(proposalId);

  if (decodeError || (isError && !isLoading)) {
    return (
      <Card className="border-2 border-rose-200 dark:border-rose-800 shadow-2xl bg-white/95 dark:bg-rose-950/95 backdrop-blur">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-rose-100 dark:bg-rose-900 rounded-full">
              <AlertCircle className="w-12 h-12 text-rose-600 dark:text-rose-400" />
            </div>
          </div>
          <CardTitle className="text-2xl text-rose-700 dark:text-rose-300">
            Oops! Link Not Found
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert className="border-rose-300 bg-rose-50 dark:bg-rose-900/50">
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <AlertTitle className="text-rose-700 dark:text-rose-300">Invalid Link</AlertTitle>
            <AlertDescription className="text-rose-600/80 dark:text-rose-400/80">
              This proposal link is invalid or has expired. Please check the link and try again.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="border-2 border-rose-200 dark:border-rose-800 shadow-2xl bg-white/95 dark:bg-rose-950/95 backdrop-blur">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-rose-100 dark:bg-rose-900 rounded-full">
              <Heart className="w-12 h-12 text-rose-600 dark:text-rose-400 animate-pulse" />
            </div>
          </div>
          <Skeleton className="h-8 w-64 mx-auto bg-rose-200 dark:bg-rose-800" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full bg-rose-200 dark:bg-rose-800" />
          <Skeleton className="h-4 w-full bg-rose-200 dark:bg-rose-800" />
          <Skeleton className="h-4 w-3/4 bg-rose-200 dark:bg-rose-800" />
        </CardContent>
      </Card>
    );
  }

  if (!proposal) {
    return null;
  }

  return (
    <Card className="border-2 border-rose-200 dark:border-rose-800 shadow-2xl bg-white/95 dark:bg-rose-950/95 backdrop-blur">
      <CardHeader className="text-center space-y-4 pb-6">
        <div className="flex justify-center gap-3">
          <Sparkles className="w-10 h-10 text-rose-500 animate-pulse" />
          <div className="p-4 bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-900 dark:to-pink-900 rounded-full shadow-lg">
            <Heart className="w-16 h-16 text-rose-600 dark:text-rose-400 fill-rose-600 dark:fill-rose-400 animate-pulse" />
          </div>
          <Sparkles className="w-10 h-10 text-rose-500 animate-pulse" />
        </div>
        <CardTitle className="text-4xl sm:text-5xl text-rose-700 dark:text-rose-300 font-bold">
          Dear {proposal.recipientName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="prose prose-rose dark:prose-invert max-w-none">
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/30 dark:to-pink-900/30 rounded-2xl p-8 border-2 border-rose-200 dark:border-rose-800 shadow-inner">
            <p className="text-lg sm:text-xl leading-relaxed text-rose-900 dark:text-rose-100 whitespace-pre-wrap font-medium">
              {proposal.message}
            </p>
          </div>
        </div>

        {proposal.senderName && (
          <div className="text-right">
            <p className="text-xl sm:text-2xl text-rose-700 dark:text-rose-300 font-semibold italic">
              With love,
            </p>
            <p className="text-2xl sm:text-3xl text-rose-600 dark:text-rose-400 font-bold mt-2">
              {proposal.senderName}
            </p>
          </div>
        )}

        <div className="flex justify-center pt-4">
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
