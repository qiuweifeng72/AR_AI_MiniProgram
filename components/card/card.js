Component({
  properties: {
    title: {
      type: String,
      value: ''
    },
    extra: {
      type: String,
      value: ''
    },
    shadow: {
      type: String,
      value: 'default'
    },
    padding: {
      type: String,
      value: 'default'
    }
  },
  options: {
    multipleSlots: true
  },
  methods: {
    handleExtraClick: function () {
      this.triggerEvent('extraClick')
    }
  }
})
