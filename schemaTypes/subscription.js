// schemas/subscription.js

export default {
    name: 'subscription',
    type: 'document',
    title: 'Subscriptions',
    fields: [
      {
        name: 'email',
        type: 'string',
        title: 'Email',
      },
      {
        name: 'subscribedAt',
        type: 'datetime',
        title: 'Subscribed At',
      }
    ]
  };
  