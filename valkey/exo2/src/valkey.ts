import { GlideClient, type PubSubMsg } from "@valkey/valkey-glide";

const subscriber = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
  pubsubSubscriptions: {
    channelsAndPatterns: {},
    callback: (message: PubSubMsg, _context: unknown) => {
      console.log(message.channel);
      console.log(message.message);
    },
    context: null,
  },
});

await subscriber.subscribe(new Set(["notifications"]), 5000);

const publisher = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

await publisher.publish("hello", "notifications");
