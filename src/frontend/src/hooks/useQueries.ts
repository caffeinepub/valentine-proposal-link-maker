import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Proposal } from '../backend';

export function useCreateProposal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      recipientName,
      message,
      senderName,
    }: {
      recipientName: string;
      message: string;
      senderName: string | null;
    }) => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      return await actor.createProposal(recipientName, message, senderName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['proposals'] });
    },
  });
}

export function useGetProposal(id: Uint8Array | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Proposal | null>({
    queryKey: ['proposal', id ? Array.from(id) : null],
    queryFn: async () => {
      if (!actor || !id) return null;
      try {
        return await actor.getProposal(id);
      } catch (error) {
        console.error('Failed to fetch proposal:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!id,
    retry: false,
  });
}

export function useGetAllProposals() {
  const { actor, isFetching } = useActor();

  return useQuery<Proposal[]>({
    queryKey: ['proposals'],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getAllProposals();
    },
    enabled: !!actor && !isFetching,
  });
}
