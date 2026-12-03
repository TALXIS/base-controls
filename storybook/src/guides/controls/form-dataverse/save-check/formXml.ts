const cell = (field: string, label: string) => `<cell showlabel="true">
    <labels><label description="${label}" languagecode="1033" /></labels>
    <control id="${field}" datafieldname="${field}" />
</cell>`

export const FORM_XML = `<form>
  <tabs>
    <tab name="summary" showlabel="false" expanded="true">
      <labels><label description="Summary" languagecode="1033" /></labels>
      <columns>
        <column width="100%">
          <sections>
            <section name="account" showlabel="true" columns="1">
              <labels><label description="Account" languagecode="1033" /></labels>
              <rows>
                <row>${cell('name', 'Account name')}</row>
                <row>${cell('websiteurl', 'Website')}</row>
                <row>${cell('telephone1', 'Phone')}</row>
              </rows>
            </section>
          </sections>
        </column>
      </columns>
    </tab>
  </tabs>
</form>`
