<div id="incp-service-gateway-domain-set-alert"></div>

<div id="incp-service-gateway-domain-set-form" class="incp-form">
  <table class="incp-formtable">
    <tr>
      <td width="280px">Name</td>
      <td>
        <input
          type="text"
          class="form-control"
          name="meta_name"
          value="{[=it.meta.name]}"
          {[?
          it.meta_name_disabled
          ]}
          disabled
          {[?]}
        />
      </td>
    </tr>

    <tr>
      <td>Owner</td>
      <td>
        <input
          type="text"
          class="form-control"
          name="meta_user"
          value="{[=it.meta.user]}"
        />
      </td>
    </tr>

    <tr>
      <td>Zone</td>
      <td>
        <select name="zone_id" class="form-select">
          {[~ it._zone_list :z]}
          <option
            value="{[=z.meta.id]}"
            {[?
            inCp.Equal(it.zone_id,
            z.meta.name)]}
            selected{[?]}
          >
            {[=z.meta.id]}
          </option>
          {[~]}
        </select>
      </td>
    </tr>

    <tr>
      <td>Action</td>
      <td>
        <select name="action" class="form-select">
          {[~ it._action_list :v]}
          <option
            value="{[=v.action]}"
            {[?
            inCp.Equal(it.action,
            v.action)]}
            selected{[?]}
          >
            {[=v.title]}
          </option>
          {[~]}
        </select>
      </td>
    </tr>

    <tr>
      <td>Description</td>
      <td>
        <input
          type="text"
          class="form-control"
          name="description"
          value="{[=it.description]}"
        />
      </td>
    </tr>

    <tr>
      <td>Let's Encrypt Enable</td>
      <td>
        <span class="incp-form-checkbox checkbox-inline">
          <input
            type="checkbox"
            name="option_letsencrypt_enable"
            value="on"
            {[?
            it.option_letsencrypt_enable_checked]}
            checked{[?]}
          />
        </span>
      </td>
    </tr>
  </table>
</div>
