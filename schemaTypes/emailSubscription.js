export default {
    name: 'subscription',
    type: 'document',
    title: 'Subscription',
    fields: [
      {
        name: 'email',
        type: 'string',
        title: 'Email Address',
        validation: Rule => Rule.required().email()
      },
      {
        name: 'subscribedAt',
        type: 'datetime',
        title: 'Subscribed At',
        options: {
          dateFormat: 'YYYY-MM-DD',
          timeFormat: 'HH:mm:ss',
          calendarTodayLabel: 'Today'
        }
      }
    ]
  };