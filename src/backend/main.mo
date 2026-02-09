import Blob "mo:core/Blob";
import Nat "mo:core/Nat";
import Nat8 "mo:core/Nat8";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type Proposal = {
    recipientName : Text;
    senderName : ?Text;
    message : Text;
  };

  module Proposal {
    public func compare(proposal1 : Proposal, proposal2 : Proposal) : Order.Order {
      switch (Text.compare(proposal1.recipientName, proposal2.recipientName)) {
        case (#equal) { Text.compare(proposal1.message, proposal2.message) };
        case (order) { order };
      };
    };
  };

  let proposals = Map.empty<Blob, Proposal>();
  var nextId = 0;

  public shared ({ caller }) func createProposal(recipientName : Text, message : Text, senderName : ?Text) : async Blob {
    if (recipientName.isEmpty() or message.isEmpty()) {
      Runtime.trap("Recipient name and message cannot be empty");
    };

    let id = Blob.fromArray([Nat8.fromNat(nextId)]);
    nextId += 1;

    let proposal : Proposal = {
      recipientName;
      message;
      senderName;
    };

    proposals.add(id, proposal);
    id;
  };

  public query ({ caller }) func getProposal(id : Blob) : async Proposal {
    switch (proposals.get(id)) {
      case (null) { Runtime.trap("Proposal not found") };
      case (?proposal) { proposal };
    };
  };

  public query ({ caller }) func getAllProposals() : async [Proposal] {
    proposals.values().toArray().sort(); // implicitly uses Proposal.compare, see Core Library
  };
};
