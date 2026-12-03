const cell = (field: string, label: string) => `<cell showlabel="true">
    <labels><label description="${label}" languagecode="1033" /></labels>
    <control id="${field}" datafieldname="${field}" />
</cell>`

export const FORM_XML = `<form>
  <tabs>
    <tab name="summary" showlabel="true" expanded="true">
      <labels><label description="Summary" languagecode="1033" /></labels>
      <columns>
        <column width="50%">
          <sections>
            <section name="contact" showlabel="true" columns="1">
              <labels><label description="Contact" languagecode="1033" /></labels>
              <rows>
                <row>${cell('name', 'Account name')}</row>
                <row>${cell('telephone1', 'Phone')}</row>
                <row>${cell('websiteurl', 'Website')}</row>
              </rows>
            </section>
          </sections>
        </column>
        <column width="50%">
          <sections>
            <section name="credit" showlabel="true" columns="1">
              <labels><label description="Credit" languagecode="1033" /></labels>
              <rows>
                <row>${cell('creditonhold', 'Credit on hold')}</row>
                <row>${cell('description', 'Reason')}</row>
              </rows>
            </section>
          </sections>
        </column>
      </columns>
    </tab>
  </tabs>
</form>`
