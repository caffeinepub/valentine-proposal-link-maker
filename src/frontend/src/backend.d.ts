import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Proposal {
    message: string;
    senderName?: string;
    recipientName: string;
}
export interface backendInterface {
    createProposal(recipientName: string, message: string, senderName: string | null): Promise<Uint8Array>;
    getAllProposals(): Promise<Array<Proposal>>;
    getProposal(id: Uint8Array): Promise<Proposal>;
}
